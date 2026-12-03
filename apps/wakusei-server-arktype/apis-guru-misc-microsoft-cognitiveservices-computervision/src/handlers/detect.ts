import { os } from '@orpc/server'
import { DetectResultSchema, ImageUrlSchema } from '../components'

export const postDetect = os
  .route({
    method: 'POST',
    path: '/detect',
    description:
      'Performs object detection on the specified image.\r\nTwo input methods are supported -- (1) Uploading an image or (2) specifying an image URL.\r\nA successful response will be returned in JSON. If the request failed, the response will contain an error code and a message to help understand what went wrong.',
    successDescription: 'The response include the detected objects in JSON format.',
  })
  .input(ImageUrlSchema)
  .output(DetectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
