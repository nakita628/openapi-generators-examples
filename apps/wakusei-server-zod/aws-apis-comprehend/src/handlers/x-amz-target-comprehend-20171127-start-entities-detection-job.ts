import { os } from '@orpc/server'
import {
  StartEntitiesDetectionJobRequestSchema,
  StartEntitiesDetectionJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127StartEntitiesDetectionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.StartEntitiesDetectionJob',
    description:
      '<p>Starts an asynchronous entity detection job for a collection of documents. Use the operation to track the status of a job.</p> <p>This API can be used for either standard entity detection or custom entity recognition. In order to be used for custom entity recognition, the optional <code>EntityRecognizerArn</code> must be used in order to provide access to the recognizer being used to detect the custom entity.</p>',
    successDescription: 'Success',
  })
  .input(StartEntitiesDetectionJobRequestSchema)
  .output(StartEntitiesDetectionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
