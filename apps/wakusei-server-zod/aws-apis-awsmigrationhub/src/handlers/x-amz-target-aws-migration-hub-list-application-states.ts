import { os } from '@orpc/server'
import * as z from 'zod'
import { ApplicationIdsSchema, ListApplicationStatesResultSchema } from '../components'

export const postXAmzTargetAWSMigrationHubListApplicationStates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSMigrationHub.ListApplicationStates',
    description:
      'Lists all the migration statuses for your applications. If you use the optional <code>ApplicationIds</code> parameter, only the migration statuses for those applications will be returned.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ApplicationIds: z
        .intersection(
          ApplicationIdsSchema,
          z
            .any()
            .meta({
              description:
                'The configurationIds from the Application Discovery Service that uniquely identifies your applications.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListApplicationStatesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
