import { os } from '@orpc/server'
import {
  DeleteCallAnalyticsCategoryRequestSchema,
  DeleteCallAnalyticsCategoryResponseSchema,
} from '../components'

export const postXAmzTargetTranscribeDeleteCallAnalyticsCategory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory',
    description:
      'Deletes a Call Analytics category. To use this operation, specify the name of the category you want to delete using <code>CategoryName</code>. Category names are case sensitive.',
    successDescription: 'Success',
  })
  .input(DeleteCallAnalyticsCategoryRequestSchema)
  .output(DeleteCallAnalyticsCategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
