import { os } from '@orpc/server'
import {
  StopTrainingEntityRecognizerRequestSchema,
  StopTrainingEntityRecognizerResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127StopTrainingEntityRecognizer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.StopTrainingEntityRecognizer',
    description:
      '<p>Stops an entity recognizer training job while in progress.</p> <p>If the training job state is <code>TRAINING</code>, the job is marked for termination and put into the <code>STOP_REQUESTED</code> state. If the training job completes before it can be stopped, it is put into the <code>TRAINED</code>; otherwise the training job is stopped and putted into the <code>STOPPED</code> state and the service sends back an HTTP 200 response with an empty HTTP body.</p>',
    successDescription: 'Success',
  })
  .input(StopTrainingEntityRecognizerRequestSchema)
  .output(StopTrainingEntityRecognizerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
