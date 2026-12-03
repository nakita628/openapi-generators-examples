import { os } from '@orpc/server'
import * as z from 'zod'
import { ListLongTermPricingResultSchema } from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceListLongTermPricing = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing',
    description: 'Lists all long-term pricing types.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListLongTermPricingResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
