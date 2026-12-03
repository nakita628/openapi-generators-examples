import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'registryId?': type(RegistryIdSchema).and(
        type('unknown').describe(
          "The Amazon Web Services account ID that's associated with the registry that contains the repositories to be described. If you do not specify a registry, the default public registry is assumed.",
        ),
      ),
      'repositoryNames?': type(RepositoryNameListSchema).and(
        type('unknown').describe(
          'A list of repositories to describe. If this parameter is omitted, then all repositories in a registry are described.',
        ),
      ),
    }),
  )
  .output(DescribeRepositoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
