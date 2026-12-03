import { os } from '@orpc/server'
import { StartTextDetectionRequestSchema, StartTextDetectionResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceStartTextDetection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.StartTextDetection',
    description:
      '<p>Starts asynchronous detection of text in a stored video.</p> <p>Amazon Rekognition Video can detect text in a video stored in an Amazon S3 bucket. Use <a>Video</a> to specify the bucket name and the filename of the video. <code>StartTextDetection</code> returns a job identifier (<code>JobId</code>) which you use to get the results of the operation. When text detection is finished, Amazon Rekognition Video publishes a completion status to the Amazon Simple Notification Service topic that you specify in <code>NotificationChannel</code>.</p> <p>To get the results of the text detection operation, first check that the status value published to the Amazon SNS topic is <code>SUCCEEDED</code>. if so, call <a>GetTextDetection</a> and pass the job identifier (<code>JobId</code>) from the initial call to <code>StartTextDetection</code>. </p>',
    successDescription: 'Success',
  })
  .input(StartTextDetectionRequestSchema)
  .output(StartTextDetectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
