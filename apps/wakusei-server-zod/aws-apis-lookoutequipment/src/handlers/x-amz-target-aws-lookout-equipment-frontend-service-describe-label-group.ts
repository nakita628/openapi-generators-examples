import { os } from '@orpc/server'
import { DescribeLabelGroupRequestSchema, DescribeLabelGroupResponseSchema } from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabelGroup',
    description: ' Returns information about the label group. ',
    successDescription: 'Success',
  })
  .input(DescribeLabelGroupRequestSchema)
  .output(DescribeLabelGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
