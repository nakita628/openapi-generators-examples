import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema,
  MaintenanceWindowExecutionIdSchema,
  MaintenanceWindowExecutionTaskIdSchema,
  MaintenanceWindowFilterListSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations',
    description:
      'Retrieves the individual task executions (one per target) for a particular task run as part of a maintenance window execution.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      WindowExecutionId: type(MaintenanceWindowExecutionIdSchema).and(
        type('unknown').describe('The ID of the maintenance window execution the task is part of.'),
      ),
      TaskId: type(MaintenanceWindowExecutionTaskIdSchema).and(
        type('unknown').describe(
          'The ID of the specific task in the maintenance window task that should be retrieved.',
        ),
      ),
      'Filters?': type(MaintenanceWindowFilterListSchema).and(
        type('unknown').describe(
          'Optional filters used to scope down the returned task invocations. The supported filter key is <code>STATUS</code> with the corresponding values <code>PENDING</code>, <code>IN_PROGRESS</code>, <code>SUCCESS</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, <code>CANCELLING</code>, and <code>CANCELLED</code>.',
        ),
      ),
    }),
  )
  .output(DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
