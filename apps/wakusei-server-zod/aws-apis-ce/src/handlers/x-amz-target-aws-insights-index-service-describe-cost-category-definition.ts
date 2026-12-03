import { os } from '@orpc/server'
import {
  DescribeCostCategoryDefinitionRequestSchema,
  DescribeCostCategoryDefinitionResponseSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceDescribeCostCategoryDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition',
    description:
      "<p>Returns the name, Amazon Resource Name (ARN), rules, definition, and effective dates of a Cost Category that's defined in the account.</p> <p>You have the option to use <code>EffectiveOn</code> to return a Cost Category that's active on a specific date. If there's no <code>EffectiveOn</code> specified, you see a Cost Category that's effective on the current date. If Cost Category is still effective, <code>EffectiveEnd</code> is omitted in the response. </p>",
    successDescription: 'Success',
  })
  .input(DescribeCostCategoryDefinitionRequestSchema)
  .output(DescribeCostCategoryDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
