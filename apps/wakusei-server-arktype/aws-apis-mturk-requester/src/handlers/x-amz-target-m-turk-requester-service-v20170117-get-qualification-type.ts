import { os } from '@orpc/server'
import {
  GetQualificationTypeRequestSchema,
  GetQualificationTypeResponseSchema,
} from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117GetQualificationType = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType',
    description:
      ' The <code>GetQualificationType</code>operation retrieves information about a Qualification type using its ID. ',
    successDescription: 'Success',
  })
  .input(GetQualificationTypeRequestSchema)
  .output(GetQualificationTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
