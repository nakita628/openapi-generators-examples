import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribeImagesFilterSchema,
  DescribeImagesResponseSchema,
  ImageIdentifierListSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImages = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImages',
    description:
      '<p>Returns metadata about the images in a repository.</p> <note> <p>Beginning with Docker version 1.9, the Docker client compresses image layers before pushing them to a V2 Docker registry. The output of the <code>docker images</code> command shows the uncompressed image size, so it may return a larger image size than the image sizes returned by <a>DescribeImages</a>.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'registryId?': type(RegistryIdSchema).and(
        type('unknown').describe(
          'The Amazon Web Services account ID associated with the registry that contains the repository in which to describe images. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
      repositoryName: type(RepositoryNameSchema).and(
        type('unknown').describe('The repository that contains the images to describe.'),
      ),
      'imageIds?': type(ImageIdentifierListSchema).and(
        type('unknown').describe('The list of image IDs for the requested repository.'),
      ),
      'filter?': type(DescribeImagesFilterSchema).and(
        type('unknown').describe(
          'The filter key and value with which to filter your <code>DescribeImages</code> results.',
        ),
      ),
    }),
  )
  .output(DescribeImagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
