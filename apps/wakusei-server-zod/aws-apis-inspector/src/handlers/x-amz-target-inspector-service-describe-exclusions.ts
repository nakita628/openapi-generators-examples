import { os } from '@orpc/server'
import { DescribeExclusionsRequestSchema, DescribeExclusionsResponseSchema } from '../components'

export const postXAmzTargetInspectorServiceDescribeExclusions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.DescribeExclusions',
    description: "Describes the exclusions that are specified by the exclusions' ARNs.",
    successDescription: 'Success',
  })
  .input(DescribeExclusionsRequestSchema)
  .output(DescribeExclusionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
