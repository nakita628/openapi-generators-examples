import { os } from '@orpc/server'
import {
  CreateExclusionsPreviewRequestSchema,
  CreateExclusionsPreviewResponseSchema,
} from '../components'

export const postXAmzTargetInspectorServiceCreateExclusionsPreview = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.CreateExclusionsPreview',
    description:
      'Starts the generation of an exclusions preview for the specified assessment template. The exclusions preview lists the potential exclusions (ExclusionPreview) that Inspector can detect before it runs the assessment. ',
    successDescription: 'Success',
  })
  .input(CreateExclusionsPreviewRequestSchema)
  .output(CreateExclusionsPreviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
