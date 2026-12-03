import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ResourceName: z
        .intersection(
          ResourceNameSchema,
          z.any().meta({ description: 'Filter migration tasks by discovered resource name.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListMigrationTasksResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
