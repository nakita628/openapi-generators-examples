import { os } from '@orpc/server'
import {
  StopTextTranslationJobRequestSchema,
  StopTextTranslationJobResponseSchema,
} from '../components'

export const postXAmzTargetAWSShineFrontendService20170701StopTextTranslationJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob',
    description:
      "<p>Stops an asynchronous batch translation job that is in progress.</p> <p>If the job's state is <code>IN_PROGRESS</code>, the job will be marked for termination and put into the <code>STOP_REQUESTED</code> state. If the job completes before it can be stopped, it is put into the <code>COMPLETED</code> state. Otherwise, the job is put into the <code>STOPPED</code> state.</p> <p>Asynchronous batch translation jobs are started with the <a>StartTextTranslationJob</a> operation. You can use the <a>DescribeTextTranslationJob</a> or <a>ListTextTranslationJobs</a> operations to get a batch translation job's <code>JobId</code>.</p>",
    successDescription: 'Success',
  })
  .input(StopTextTranslationJobRequestSchema)
  .output(StopTextTranslationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
