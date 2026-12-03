import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeImagesResponseSchema,
  ImageIdentifierListSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
} from '../components'

export const postXAmzTargetSpencerFrontendServiceDescribeImages = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SpencerFrontendService.DescribeImages',
    description:
      "<p>Returns metadata that's related to the images in a repository in a public registry.</p> <note> <p>Beginning with Docker version 1.9, the Docker client compresses image layers before pushing them to a V2 Docker registry. The output of the <code>docker images</code> command shows the uncompressed image size. Therefore, it might return a larger image size than the image sizes that are returned by <a>DescribeImages</a>.</p> </note>",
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
                "The Amazon Web Services account ID that's associated with the public registry that contains the repository where images are described. If you do not specify a registry, the default public registry is assumed.",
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
    }),
  )
  .output(DescribeImagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
