import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      registryId: z
        .intersection(
          RegistryIdSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Web Services account ID associated with the registry that contains the repository in which to describe images. If you do not specify a registry, the default registry is assumed.',
            }),
        )
        .exactOptional(),
      repositoryName: z.intersection(
        RepositoryNameSchema,
        z.any().meta({ description: 'The repository that contains the images to describe.' }),
      ),
      imageIds: z
        .intersection(
          ImageIdentifierListSchema,
          z.any().meta({ description: 'The list of image IDs for the requested repository.' }),
        )
        .exactOptional(),
      filter: z
        .intersection(
          DescribeImagesFilterSchema,
          z
            .any()
            .meta({
              description:
                'The filter key and value with which to filter your <code>DescribeImages</code> results.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeImagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
