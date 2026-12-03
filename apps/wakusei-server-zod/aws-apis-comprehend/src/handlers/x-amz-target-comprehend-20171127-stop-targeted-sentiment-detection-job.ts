import { os } from '@orpc/server'
import {
  StopTargetedSentimentDetectionJobRequestSchema,
  StopTargetedSentimentDetectionJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127StopTargetedSentimentDetectionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.StopTargetedSentimentDetectionJob',
    description:
      '<p>Stops a targeted sentiment detection job in progress.</p> <p>If the job state is <code>IN_PROGRESS</code>, the job is marked for termination and put into the <code>STOP_REQUESTED</code> state. If the job completes before it can be stopped, it is put into the <code>COMPLETED</code> state; otherwise the job is be stopped and put into the <code>STOPPED</code> state.</p> <p>If the job is in the <code>COMPLETED</code> or <code>FAILED</code> state when you call the <code>StopDominantLanguageDetectionJob</code> operation, the operation returns a 400 Internal Request Exception. </p> <p>When a job is stopped, any documents already processed are written to the output location.</p>',
    successDescription: 'Success',
  })
  .input(StopTargetedSentimentDetectionJobRequestSchema)
  .output(StopTargetedSentimentDetectionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
