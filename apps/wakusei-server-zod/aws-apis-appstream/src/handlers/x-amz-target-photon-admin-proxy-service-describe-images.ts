import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ArnListSchema,
  DescribeImagesResultSchema,
  StringListSchema,
  VisibilityTypeSchema,
} from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDescribeImages = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeImages',
    description:
      'Retrieves a list that describes one or more specified images, if the image names or image ARNs are provided. Otherwise, all images in the account are described.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Names: z
        .intersection(
          StringListSchema,
          z.any().meta({ description: 'The names of the public or private images to describe.' }),
        )
        .exactOptional(),
      Arns: z
        .intersection(
          ArnListSchema,
          z
            .any()
            .meta({
              description: 'The ARNs of the public, private, and shared images to describe.',
            }),
        )
        .exactOptional(),
      Type: z
        .intersection(
          VisibilityTypeSchema,
          z
            .any()
            .meta({ description: 'The type of image (public, private, or shared) to describe. ' }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeImagesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
