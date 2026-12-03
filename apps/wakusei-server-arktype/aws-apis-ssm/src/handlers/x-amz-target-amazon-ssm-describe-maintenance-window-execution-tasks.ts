import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribeMaintenanceWindowExecutionTasksResultSchema,
  MaintenanceWindowExecutionIdSchema,
  MaintenanceWindowFilterListSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks',
    description: 'For a given maintenance window execution, lists the tasks that were run.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      WindowExecutionId: type(MaintenanceWindowExecutionIdSchema).and(
        type('unknown').describe(
          'The ID of the maintenance window execution whose task executions should be retrieved.',
        ),
      ),
      'Filters?': type(MaintenanceWindowFilterListSchema).and(
        type('unknown').describe(
          'Optional filters used to scope down the returned tasks. The supported filter key is <code>STATUS</code> with the corresponding values <code>PENDING</code>, <code>IN_PROGRESS</code>, <code>SUCCESS</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, <code>CANCELLING</code>, and <code>CANCELLED</code>.',
        ),
      ),
    }),
  )
  .output(DescribeMaintenanceWindowExecutionTasksResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
