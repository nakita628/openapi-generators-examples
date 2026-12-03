import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Names: v.optional(
        v.intersect([
          StringListSchema,
          v.pipe(v.any(), v.description('The names of the public or private images to describe.')),
        ]),
      ),
      Arns: v.optional(
        v.intersect([
          ArnListSchema,
          v.pipe(
            v.any(),
            v.description('The ARNs of the public, private, and shared images to describe.'),
          ),
        ]),
      ),
      Type: v.optional(
        v.intersect([
          VisibilityTypeSchema,
          v.pipe(
            v.any(),
            v.description('The type of image (public, private, or shared) to describe. '),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeImagesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
