import { os } from '@orpc/server'
import {
  CreateDetectorVersionRequestSchema,
  CreateDetectorVersionResultSchema,
} from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeCreateDetectorVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateDetectorVersion',
    description:
      'Creates a detector version. The detector version starts in a <code>DRAFT</code> status.',
    successDescription: 'Success',
  })
  .input(CreateDetectorVersionRequestSchema)
  .output(CreateDetectorVersionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
