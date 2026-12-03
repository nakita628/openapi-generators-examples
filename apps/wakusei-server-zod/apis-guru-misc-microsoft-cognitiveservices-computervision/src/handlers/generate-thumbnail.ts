import { os } from '@orpc/server'
import * as z from 'zod'

export const postGenerateThumbnail = os
  .route({
    method: 'POST',
    path: '/generateThumbnail',
    description:
      'This operation generates a thumbnail image with the user-specified width and height. By default, the service analyzes the image, identifies the region of interest (ROI), and generates smart cropping coordinates based on the ROI. Smart cropping helps when you specify an aspect ratio that differs from that of the input image.\r\nA successful response contains the thumbnail image binary. If the request failed, the response contains an error code and a message to help determine what went wrong.\r\nUpon failure, the error code and an error message are returned. The error code could be one of InvalidImageUrl, InvalidImageFormat, InvalidImageSize, InvalidThumbnailSize, NotSupportedImage, FailedToProcess, Timeout, or InternalServerError.',
    successDescription: 'The generated thumbnail in binary format.',
  })
  .input(
    z.object({
      width: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1024),
      ),
      height: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1024),
      ),
      smartCropping: z.stringbool().default(false).exactOptional(),
      url: z.string().meta({ description: 'Publicly reachable URL of an image.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
