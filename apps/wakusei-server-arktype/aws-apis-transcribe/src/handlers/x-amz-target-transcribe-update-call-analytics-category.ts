import { os } from '@orpc/server'
import {
  UpdateCallAnalyticsCategoryRequestSchema,
  UpdateCallAnalyticsCategoryResponseSchema,
} from '../components'

export const postXAmzTargetTranscribeUpdateCallAnalyticsCategory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory',
    description:
      '<p>Updates the specified Call Analytics category with new rules. Note that the <code>UpdateCallAnalyticsCategory</code> operation overwrites all existing rules contained in the specified category. You cannot append additional rules onto an existing category.</p> <p>To create a new category, see .</p>',
    successDescription: 'Success',
  })
  .input(UpdateCallAnalyticsCategoryRequestSchema)
  .output(UpdateCallAnalyticsCategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
