import { os } from '@orpc/server'
import { AreaOfInterestResultSchema, ImageUrlSchema } from '../components'

export const postAreaOfInterest = os
  .route({
    method: 'POST',
    path: '/areaOfInterest',
    description:
      'This operation returns a bounding box around the most important area of the image.\r\nA successful response will be returned in JSON. If the request failed, the response contains an error code and a message to help determine what went wrong.\r\nUpon failure, the error code and an error message are returned. The error code could be one of InvalidImageUrl, InvalidImageFormat, InvalidImageSize, NotSupportedImage, FailedToProcess, Timeout, or InternalServerError.',
    successDescription: 'The response includes the extracted area of interest in JSON format.',
  })
  .input(ImageUrlSchema)
  .output(AreaOfInterestResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
