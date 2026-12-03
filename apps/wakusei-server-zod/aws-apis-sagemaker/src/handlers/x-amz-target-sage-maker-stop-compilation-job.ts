import { os } from '@orpc/server'
import { StopCompilationJobRequestSchema } from '../components'

export const postXAmzTargetSageMakerStopCompilationJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.StopCompilationJob',
    description:
      "<p>Stops a model compilation job.</p> <p> To stop a job, Amazon SageMaker sends the algorithm the SIGTERM signal. This gracefully shuts the job down. If the job hasn't stopped, it sends the SIGKILL signal.</p> <p>When it receives a <code>StopCompilationJob</code> request, Amazon SageMaker changes the <code>CompilationJobStatus</code> of the job to <code>Stopping</code>. After Amazon SageMaker stops the job, it sets the <code>CompilationJobStatus</code> to <code>Stopped</code>. </p>",
    successDescription: 'Success',
  })
  .input(StopCompilationJobRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
