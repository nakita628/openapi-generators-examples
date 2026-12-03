import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListCostCategoryDefinitionsResponseSchema, ZonedDateTimeSchema } from '../components'

export const postXAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions',
    description:
      'Returns the name, Amazon Resource Name (ARN), <code>NumberOfRules</code> and effective dates of all Cost Categories defined in the account. You have the option to use <code>EffectiveOn</code> to return a list of Cost Categories that were active on a specific date. If there is no <code>EffectiveOn</code> specified, you’ll see Cost Categories that are effective on the current date. If Cost Category is still effective, <code>EffectiveEnd</code> is omitted in the response. <code>ListCostCategoryDefinitions</code> supports pagination. The request can have a <code>MaxResults</code> range up to 100.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      EffectiveOn: v.optional(
        v.intersect([
          ZonedDateTimeSchema,
          v.pipe(v.any(), v.description('The date when the Cost Category was effective. ')),
        ]),
      ),
    }),
  )
  .output(ListCostCategoryDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
