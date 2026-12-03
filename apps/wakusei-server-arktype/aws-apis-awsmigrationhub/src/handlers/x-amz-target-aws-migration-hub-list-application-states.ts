import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'ApplicationIds?': type(ApplicationIdsSchema).and(
        type('unknown').describe(
          'The configurationIds from the Application Discovery Service that uniquely identifies your applications.',
        ),
      ),
    }),
  )
  .output(ListApplicationStatesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
