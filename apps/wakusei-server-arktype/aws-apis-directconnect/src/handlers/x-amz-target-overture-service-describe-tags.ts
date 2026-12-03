import { os } from '@orpc/server'
import { DescribeTagsRequestSchema, DescribeTagsResponseSchema } from '../components'

export const postXAmzTargetOvertureServiceDescribeTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DescribeTags',
    description: 'Describes the tags associated with the specified Direct Connect resources.',
    successDescription: 'Success',
  })
  .input(DescribeTagsRequestSchema)
  .output(DescribeTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
