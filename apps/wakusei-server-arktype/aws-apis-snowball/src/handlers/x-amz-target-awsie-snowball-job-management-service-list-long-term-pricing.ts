import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListLongTermPricingResultSchema } from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceListLongTermPricing = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing',
    description: 'Lists all long-term pricing types.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListLongTermPricingResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
