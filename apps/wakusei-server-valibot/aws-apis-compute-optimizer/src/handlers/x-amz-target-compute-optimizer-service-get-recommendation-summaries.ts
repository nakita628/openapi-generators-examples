import { os } from '@orpc/server'
import * as v from 'valibot'
import { AccountIdsSchema, GetRecommendationSummariesResponseSchema } from '../components'

export const postXAmzTargetComputeOptimizerServiceGetRecommendationSummaries = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries',
    description:
      '<p>Returns the optimization findings for an account.</p> <p>It returns the number of:</p> <ul> <li> <p>Amazon EC2 instances in an account that are <code>Underprovisioned</code>, <code>Overprovisioned</code>, or <code>Optimized</code>.</p> </li> <li> <p>Auto Scaling groups in an account that are <code>NotOptimized</code>, or <code>Optimized</code>.</p> </li> <li> <p>Amazon EBS volumes in an account that are <code>NotOptimized</code>, or <code>Optimized</code>.</p> </li> <li> <p>Lambda functions in an account that are <code>NotOptimized</code>, or <code>Optimized</code>.</p> </li> <li> <p>Amazon ECS services in an account that are <code>Underprovisioned</code>, <code>Overprovisioned</code>, or <code>Optimized</code>.</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      accountIds: v.optional(
        v.intersect([
          AccountIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ID of the Amazon Web Services account for which to return recommendation summaries.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return recommendation summaries.</p> <p>Only one account ID can be specified per request.</p>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(GetRecommendationSummariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
