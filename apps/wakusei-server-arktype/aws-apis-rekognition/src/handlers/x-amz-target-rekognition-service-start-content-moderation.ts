import { os } from '@orpc/server'
import {
  StartContentModerationRequestSchema,
  StartContentModerationResponseSchema,
} from '../components'

export const postXAmzTargetRekognitionServiceStartContentModeration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.StartContentModeration',
    description:
      '<p> Starts asynchronous detection of inappropriate, unwanted, or offensive content in a stored video. For a list of moderation labels in Amazon Rekognition, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/moderation.html#moderation-api">Using the image and video moderation APIs</a>.</p> <p>Amazon Rekognition Video can moderate content in a video stored in an Amazon S3 bucket. Use <a>Video</a> to specify the bucket name and the filename of the video. <code>StartContentModeration</code> returns a job identifier (<code>JobId</code>) which you use to get the results of the analysis. When content analysis is finished, Amazon Rekognition Video publishes a completion status to the Amazon Simple Notification Service topic that you specify in <code>NotificationChannel</code>.</p> <p>To get the results of the content analysis, first check that the status value published to the Amazon SNS topic is <code>SUCCEEDED</code>. If so, call <a>GetContentModeration</a> and pass the job identifier (<code>JobId</code>) from the initial call to <code>StartContentModeration</code>. </p> <p>For more information, see Moderating content in the Amazon Rekognition Developer Guide.</p>',
    successDescription: 'Success',
  })
  .input(StartContentModerationRequestSchema)
  .output(StartContentModerationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
