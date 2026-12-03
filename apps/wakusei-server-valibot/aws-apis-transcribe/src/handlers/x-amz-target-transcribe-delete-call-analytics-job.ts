import { os } from '@orpc/server'
import {
  DeleteCallAnalyticsJobRequestSchema,
  DeleteCallAnalyticsJobResponseSchema,
} from '../components'

export const postXAmzTargetTranscribeDeleteCallAnalyticsJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob',
    description:
      'Deletes a Call Analytics job. To use this operation, specify the name of the job you want to delete using <code>CallAnalyticsJobName</code>. Job names are case sensitive.',
    successDescription: 'Success',
  })
  .input(DeleteCallAnalyticsJobRequestSchema)
  .output(DeleteCallAnalyticsJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
