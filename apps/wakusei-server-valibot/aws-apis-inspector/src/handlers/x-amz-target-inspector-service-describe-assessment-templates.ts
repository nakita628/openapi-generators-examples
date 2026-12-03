import { os } from '@orpc/server'
import {
  DescribeAssessmentTemplatesRequestSchema,
  DescribeAssessmentTemplatesResponseSchema,
} from '../components'

export const postXAmzTargetInspectorServiceDescribeAssessmentTemplates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.DescribeAssessmentTemplates',
    description:
      'Describes the assessment templates that are specified by the ARNs of the assessment templates.',
    successDescription: 'Success',
  })
  .input(DescribeAssessmentTemplatesRequestSchema)
  .output(DescribeAssessmentTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
