import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeRepositoriesResponseSchema,
  RegistryIdSchema,
  RepositoryNameListSchema,
} from '../components'

export const postXAmzTargetSpencerFrontendServiceDescribeRepositories = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SpencerFrontendService.DescribeRepositories',
    description: 'Describes repositories that are in a public registry.',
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
                "The Amazon Web Services account ID that's associated with the registry that contains the repositories to be described. If you do not specify a registry, the default public registry is assumed.",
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
