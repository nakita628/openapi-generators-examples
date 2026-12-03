import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Names?': type(StringListSchema).and(
        type('unknown').describe('The names of the public or private images to describe.'),
      ),
      'Arns?': type(ArnListSchema).and(
        type('unknown').describe('The ARNs of the public, private, and shared images to describe.'),
      ),
      'Type?': type(VisibilityTypeSchema).and(
        type('unknown').describe('The type of image (public, private, or shared) to describe. '),
      ),
    }),
  )
  .output(DescribeImagesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
