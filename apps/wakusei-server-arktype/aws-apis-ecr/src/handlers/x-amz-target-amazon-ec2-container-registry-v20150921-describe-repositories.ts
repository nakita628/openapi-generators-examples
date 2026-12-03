import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'registryId?': type(RegistryIdSchema).and(
        type('unknown').describe(
          'The Amazon Web Services account ID associated with the registry that contains the repositories to be described. If you do not specify a registry, the default registry is assumed.',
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
