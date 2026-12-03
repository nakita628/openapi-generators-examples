import { os } from '@orpc/server'
import {
  GetCallAnalyticsCategoryRequestSchema,
  GetCallAnalyticsCategoryResponseSchema,
} from '../components'

export const postXAmzTargetTranscribeGetCallAnalyticsCategory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.GetCallAnalyticsCategory',
    description:
      '<p>Provides information about the specified Call Analytics category.</p> <p>To get a list of your Call Analytics categories, use the operation.</p>',
    successDescription: 'Success',
  })
  .input(GetCallAnalyticsCategoryRequestSchema)
  .output(GetCallAnalyticsCategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
