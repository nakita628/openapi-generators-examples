import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      nextToken: z.string().exactOptional(),
      repositoryName: z.intersection(
        RepositoryNameSchema,
        z.any().meta({ description: 'The repository name.' }),
      ),
      repositoryProvider: z.intersection(
        RepositoryProviderSchema,
        z.any().meta({ description: 'The repository provider.' }),
      ),
      syncType: z.intersection(
        SyncTypeSchema,
        z
          .any()
          .meta({
            description: 'The sync type. The only supported value is <code>TEMPLATE_SYNC</code>.',
          }),
      ),
    }),
  )
  .output(ListRepositorySyncDefinitionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
