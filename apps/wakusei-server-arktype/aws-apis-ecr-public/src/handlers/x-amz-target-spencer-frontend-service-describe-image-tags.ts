import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'registryId?': type(RegistryIdSchema).and(
        type('unknown').describe(
          "The Amazon Web Services account ID that's associated with the public registry that contains the repository where images are described. If you do not specify a registry, the default public registry is assumed.",
        ),
      ),
      repositoryName: type(RepositoryNameSchema).and(
        type('unknown').describe(
          'The name of the repository that contains the image tag details to describe.',
        ),
      ),
    }),
  )
  .output(DescribeImageTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
