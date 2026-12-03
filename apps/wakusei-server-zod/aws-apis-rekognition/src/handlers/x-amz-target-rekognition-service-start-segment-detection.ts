import { os } from '@orpc/server'
import {
  StartSegmentDetectionRequestSchema,
  StartSegmentDetectionResponseSchema,
} from '../components'

export const postXAmzTargetRekognitionServiceStartSegmentDetection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.StartSegmentDetection',
    description:
      '<p>Starts asynchronous detection of segment detection in a stored video.</p> <p>Amazon Rekognition Video can detect segments in a video stored in an Amazon S3 bucket. Use <a>Video</a> to specify the bucket name and the filename of the video. <code>StartSegmentDetection</code> returns a job identifier (<code>JobId</code>) which you use to get the results of the operation. When segment detection is finished, Amazon Rekognition Video publishes a completion status to the Amazon Simple Notification Service topic that you specify in <code>NotificationChannel</code>.</p> <p>You can use the <code>Filters</code> (<a>StartSegmentDetectionFilters</a>) input parameter to specify the minimum detection confidence returned in the response. Within <code>Filters</code>, use <code>ShotFilter</code> (<a>StartShotDetectionFilter</a>) to filter detected shots. Use <code>TechnicalCueFilter</code> (<a>StartTechnicalCueDetectionFilter</a>) to filter technical cues. </p> <p>To get the results of the segment detection operation, first check that the status value published to the Amazon SNS topic is <code>SUCCEEDED</code>. if so, call <a>GetSegmentDetection</a> and pass the job identifier (<code>JobId</code>) from the initial call to <code>StartSegmentDetection</code>. </p> <p>For more information, see Detecting video segments in stored video in the Amazon Rekognition Developer Guide.</p>',
    successDescription: 'Success',
  })
  .input(StartSegmentDetectionRequestSchema)
  .output(StartSegmentDetectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
