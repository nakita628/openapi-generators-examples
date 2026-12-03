import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ProgressUpdateStream: v.intersect([
        ProgressUpdateStreamSchema,
        v.pipe(v.any(), v.description('The name of the ProgressUpdateStream.')),
      ]),
      MigrationTaskName: v.intersect([
        MigrationTaskNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the MigrationTask. <i>Do not store personal data in this field.</i> ',
          ),
        ),
      ]),
    }),
  )
  .output(ListDiscoveredResourcesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
