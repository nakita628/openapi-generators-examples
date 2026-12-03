import { os } from '@orpc/server'
import {
  DescribeAssessmentTargetsRequestSchema,
  DescribeAssessmentTargetsResponseSchema,
} from '../components'

export const postXAmzTargetInspectorServiceDescribeAssessmentTargets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.DescribeAssessmentTargets',
    description:
      'Describes the assessment targets that are specified by the ARNs of the assessment targets.',
    successDescription: 'Success',
  })
  .input(DescribeAssessmentTargetsRequestSchema)
  .output(DescribeAssessmentTargetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
