import { os } from '@orpc/server'
import {
  UpdateDetectorVersionRequestSchema,
  UpdateDetectorVersionResultSchema,
} from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateDetectorVersion',
    description:
      ' Updates a detector version. The detector version attributes that you can update include models, external model endpoints, rules, rule execution mode, and description. You can only update a <code>DRAFT</code> detector version.',
    successDescription: 'Success',
  })
  .input(UpdateDetectorVersionRequestSchema)
  .output(UpdateDetectorVersionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
