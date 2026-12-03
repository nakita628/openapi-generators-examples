import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      nextToken: v.optional(v.string()),
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The repository name.')),
      ]),
      repositoryProvider: v.intersect([
        RepositoryProviderSchema,
        v.pipe(v.any(), v.description('The repository provider.')),
      ]),
      syncType: v.intersect([
        SyncTypeSchema,
        v.pipe(
          v.any(),
          v.description('The sync type. The only supported value is <code>TEMPLATE_SYNC</code>.'),
        ),
      ]),
    }),
  )
  .output(ListRepositorySyncDefinitionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
