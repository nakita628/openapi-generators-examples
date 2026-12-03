import { os } from '@orpc/server'
import * as z from 'zod'
import { FaceSearchSortBySchema, GetFaceSearchResponseSchema, JobIdSchema } from '../components'

export const postXAmzTargetRekognitionServiceGetFaceSearch = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.GetFaceSearch',
    description:
      '<p>Gets the face search results for Amazon Rekognition Video face search started by <a>StartFaceSearch</a>. The search returns faces in a collection that match the faces of persons detected in a video. It also includes the time(s) that faces are matched in the video.</p> <p>Face search in a video is an asynchronous operation. You start face search by calling to <a>StartFaceSearch</a> which returns a job identifier (<code>JobId</code>). When the search operation finishes, Amazon Rekognition Video publishes a completion status to the Amazon Simple Notification Service topic registered in the initial call to <code>StartFaceSearch</code>. To get the search results, first check that the status value published to the Amazon SNS topic is <code>SUCCEEDED</code>. If so, call <code>GetFaceSearch</code> and pass the job identifier (<code>JobId</code>) from the initial call to <code>StartFaceSearch</code>.</p> <p>For more information, see Searching Faces in a Collection in the Amazon Rekognition Developer Guide.</p> <p>The search results are retured in an array, <code>Persons</code>, of <a>PersonMatch</a> objects. Each<code>PersonMatch</code> element contains details about the matching faces in the input collection, person information (facial attributes, bounding boxes, and person identifer) for the matched person, and the time the person was matched in the video.</p> <note> <p> <code>GetFaceSearch</code> only returns the default facial attributes (<code>BoundingBox</code>, <code>Confidence</code>, <code>Landmarks</code>, <code>Pose</code>, and <code>Quality</code>). The other facial attributes listed in the <code>Face</code> object of the following response syntax are not returned. For more information, see FaceDetail in the Amazon Rekognition Developer Guide. </p> </note> <p>By default, the <code>Persons</code> array is sorted by the time, in milliseconds from the start of the video, persons are matched. You can also sort by persons by specifying <code>INDEX</code> for the <code>SORTBY</code> input parameter.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      JobId: z.intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description:
              'The job identifer for the search request. You get the job identifier from an initial call to <code>StartFaceSearch</code>.',
          }),
      ),
      SortBy: z
        .intersection(
          FaceSearchSortBySchema,
          z
            .any()
            .meta({
              description:
                'Sort to use for grouping faces in the response. Use <code>TIMESTAMP</code> to group faces by the time that they are recognized. Use <code>INDEX</code> to sort by recognized faces. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(GetFaceSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
