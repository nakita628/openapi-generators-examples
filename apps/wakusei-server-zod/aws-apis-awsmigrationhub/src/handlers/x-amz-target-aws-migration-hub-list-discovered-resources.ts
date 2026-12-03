import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ProgressUpdateStream: z.intersection(
        ProgressUpdateStreamSchema,
        z.any().meta({ description: 'The name of the ProgressUpdateStream.' }),
      ),
      MigrationTaskName: z.intersection(
        MigrationTaskNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the MigrationTask. <i>Do not store personal data in this field.</i> ',
          }),
      ),
    }),
  )
  .output(ListDiscoveredResourcesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
