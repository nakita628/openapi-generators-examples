import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListMigrationTasksResultSchema, ResourceNameSchema } from '../components'

export const postXAmzTargetAWSMigrationHubListMigrationTasks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSMigrationHub.ListMigrationTasks',
    description:
      '<p>Lists all, or filtered by resource name, migration tasks associated with the user account making this call. This API has the following traits:</p> <ul> <li> <p>Can show a summary list of the most recent migration tasks.</p> </li> <li> <p>Can show a summary list of migration tasks associated with a given discovered resource.</p> </li> <li> <p>Lists migration tasks in a paginated interface.</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'ResourceName?': type(ResourceNameSchema).and(
        type('unknown').describe('Filter migration tasks by discovered resource name.'),
      ),
    }),
  )
  .output(ListMigrationTasksResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
