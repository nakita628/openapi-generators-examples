import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeRepositoriesResponseSchema,
  RegistryIdSchema,
  RepositoryNameListSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRepositories = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeRepositories',
    description: 'Describes image repositories in a registry.',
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
                'The Amazon Web Services account ID associated with the registry that contains the repositories to be described. If you do not specify a registry, the default registry is assumed.',
            }),
        )
        .exactOptional(),
      repositoryNames: z
        .intersection(
          RepositoryNameListSchema,
          z
            .any()
            .meta({
              description:
                'A list of repositories to describe. If this parameter is omitted, then all repositories in a registry are described.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeRepositoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
