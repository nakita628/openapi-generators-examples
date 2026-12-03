import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTasksResponseSchema, TaskFiltersSchema } from '../components'

export const postXAmzTargetFmrsServiceListTasks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.ListTasks',
    description: 'Returns a list of the DataSync tasks you created.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          TaskFiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              'You can use API filters to narrow down the list of resources returned by <code>ListTasks</code>. For example, to retrieve all tasks on a specific source location, you can use <code>ListTasks</code> with filter name <code>LocationId</code> and <code>Operator Equals</code> with the ARN for the location.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
