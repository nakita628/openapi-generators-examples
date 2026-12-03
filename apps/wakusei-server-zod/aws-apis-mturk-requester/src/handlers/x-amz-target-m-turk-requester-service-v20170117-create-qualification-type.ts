import { os } from '@orpc/server'
import {
  CreateQualificationTypeRequestSchema,
  CreateQualificationTypeResponseSchema,
} from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117CreateQualificationType = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType',
    description:
      ' The <code>CreateQualificationType</code> operation creates a new Qualification type, which is represented by a <code>QualificationType</code> data structure. ',
    successDescription: 'Success',
  })
  .input(CreateQualificationTypeRequestSchema)
  .output(CreateQualificationTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
