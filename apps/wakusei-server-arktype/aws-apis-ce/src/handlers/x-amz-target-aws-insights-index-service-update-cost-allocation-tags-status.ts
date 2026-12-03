import { os } from '@orpc/server'
import {
  UpdateCostAllocationTagsStatusRequestSchema,
  UpdateCostAllocationTagsStatusResponseSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceUpdateCostAllocationTagsStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus',
    description:
      "Updates status for cost allocation tags in bulk, with maximum batch size of 20. If the tag status that's updated is the same as the existing tag status, the request doesn't fail. Instead, it doesn't have any effect on the tag status (for example, activating the active tag). ",
    successDescription: 'Success',
  })
  .input(UpdateCostAllocationTagsStatusRequestSchema)
  .output(UpdateCostAllocationTagsStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
