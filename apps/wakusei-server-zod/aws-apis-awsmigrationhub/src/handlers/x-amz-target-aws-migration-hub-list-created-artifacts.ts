import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListCreatedArtifactsResultSchema,
  MigrationTaskNameSchema,
  ProgressUpdateStreamSchema,
} from '../components'

export const postXAmzTargetAWSMigrationHubListCreatedArtifacts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts',
    description:
      '<p>Lists the created artifacts attached to a given migration task in an update stream. This API has the following traits:</p> <ul> <li> <p>Gets the list of the created artifacts while migration is taking place.</p> </li> <li> <p>Shows the artifacts created by the migration tool that was associated by the <code>AssociateCreatedArtifact</code> API. </p> </li> <li> <p>Lists created artifacts in a paginated interface. </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ProgressUpdateStream: z.intersection(
        ProgressUpdateStreamSchema,
        z.any().meta({ description: 'The name of the ProgressUpdateStream. ' }),
      ),
      MigrationTaskName: z.intersection(
        MigrationTaskNameSchema,
        z
          .any()
          .meta({
            description:
              'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
          }),
      ),
    }),
  )
  .output(ListCreatedArtifactsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
