import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeImageTagsResponseSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
} from '../components'

export const postXAmzTargetSpencerFrontendServiceDescribeImageTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SpencerFrontendService.DescribeImageTags',
    description: 'Returns the image tag details for a repository in a public registry.',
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
        z
          .any()
          .meta({
            description:
              'The name of the repository that contains the image tag details to describe.',
          }),
      ),
    }),
  )
  .output(DescribeImageTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
