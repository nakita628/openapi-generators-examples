import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ApplicationIds: v.optional(
        v.intersect([
          ApplicationIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configurationIds from the Application Discovery Service that uniquely identifies your applications.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListApplicationStatesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
