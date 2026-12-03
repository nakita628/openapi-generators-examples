import { os } from '@orpc/server'
import {
  CreateAssessmentTemplateRequestSchema,
  CreateAssessmentTemplateResponseSchema,
} from '../components'

export const postXAmzTargetInspectorServiceCreateAssessmentTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.CreateAssessmentTemplate',
    description:
      'Creates an assessment template for the assessment target that is specified by the ARN of the assessment target. If the <a href="https://docs.aws.amazon.com/inspector/latest/userguide/inspector_slr.html">service-linked role</a> isn’t already registered, this action also creates and registers a service-linked role to grant Amazon Inspector access to AWS Services needed to perform security assessments.',
    successDescription: 'Success',
  })
  .input(CreateAssessmentTemplateRequestSchema)
  .output(CreateAssessmentTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
