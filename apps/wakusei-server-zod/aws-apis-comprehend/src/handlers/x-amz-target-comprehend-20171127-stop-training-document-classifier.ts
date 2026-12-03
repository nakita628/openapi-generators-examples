import { os } from '@orpc/server'
import {
  StopTrainingDocumentClassifierRequestSchema,
  StopTrainingDocumentClassifierResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127StopTrainingDocumentClassifier = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.StopTrainingDocumentClassifier',
    description:
      '<p>Stops a document classifier training job while in progress.</p> <p>If the training job state is <code>TRAINING</code>, the job is marked for termination and put into the <code>STOP_REQUESTED</code> state. If the training job completes before it can be stopped, it is put into the <code>TRAINED</code>; otherwise the training job is stopped and put into the <code>STOPPED</code> state and the service sends back an HTTP 200 response with an empty HTTP body. </p>',
    successDescription: 'Success',
  })
  .input(StopTrainingDocumentClassifierRequestSchema)
  .output(StopTrainingDocumentClassifierResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
