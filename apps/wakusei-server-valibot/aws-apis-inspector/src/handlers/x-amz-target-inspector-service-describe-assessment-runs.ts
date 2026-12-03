import { os } from '@orpc/server'
import {
  DescribeAssessmentRunsRequestSchema,
  DescribeAssessmentRunsResponseSchema,
} from '../components'

export const postXAmzTargetInspectorServiceDescribeAssessmentRuns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.DescribeAssessmentRuns',
    description:
      'Describes the assessment runs that are specified by the ARNs of the assessment runs.',
    successDescription: 'Success',
  })
  .input(DescribeAssessmentRunsRequestSchema)
  .output(DescribeAssessmentRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
