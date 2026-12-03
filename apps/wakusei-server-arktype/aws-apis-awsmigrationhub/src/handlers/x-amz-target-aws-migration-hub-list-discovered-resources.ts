import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListDiscoveredResourcesResultSchema,
  MigrationTaskNameSchema,
  ProgressUpdateStreamSchema,
} from '../components'

export const postXAmzTargetAWSMigrationHubListDiscoveredResources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources',
    description: 'Lists discovered resources associated with the given <code>MigrationTask</code>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ProgressUpdateStream: type(ProgressUpdateStreamSchema).and(
        type('unknown').describe('The name of the ProgressUpdateStream.'),
      ),
      MigrationTaskName: type(MigrationTaskNameSchema).and(
        type('unknown').describe(
          'The name of the MigrationTask. <i>Do not store personal data in this field.</i> ',
        ),
      ),
    }),
  )
  .output(ListDiscoveredResourcesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
