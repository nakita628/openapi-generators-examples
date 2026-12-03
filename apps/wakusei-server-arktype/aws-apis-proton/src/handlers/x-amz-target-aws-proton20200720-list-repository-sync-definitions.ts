import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListRepositorySyncDefinitionsOutputSchema,
  RepositoryNameSchema,
  RepositoryProviderSchema,
  SyncTypeSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720ListRepositorySyncDefinitions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListRepositorySyncDefinitions',
    description: 'List repository sync definitions with detail data.',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string'),
      repositoryName: type(RepositoryNameSchema).and(
        type('unknown').describe('The repository name.'),
      ),
      repositoryProvider: type(RepositoryProviderSchema).and(
        type('unknown').describe('The repository provider.'),
      ),
      syncType: type(SyncTypeSchema).and(
        type('unknown').describe(
          'The sync type. The only supported value is <code>TEMPLATE_SYNC</code>.',
        ),
      ),
    }),
  )
  .output(ListRepositorySyncDefinitionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
