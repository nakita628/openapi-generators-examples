import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListLongTermPricingResultSchema } from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceListLongTermPricing = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing',
    description: 'Lists all long-term pricing types.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListLongTermPricingResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
