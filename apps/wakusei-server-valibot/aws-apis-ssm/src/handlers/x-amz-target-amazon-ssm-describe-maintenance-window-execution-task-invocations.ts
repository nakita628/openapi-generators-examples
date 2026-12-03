import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      WindowExecutionId: v.intersect([
        MaintenanceWindowExecutionIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the maintenance window execution the task is part of.'),
        ),
      ]),
      TaskId: v.intersect([
        MaintenanceWindowExecutionTaskIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the specific task in the maintenance window task that should be retrieved.',
          ),
        ),
      ]),
      Filters: v.optional(
        v.intersect([
          MaintenanceWindowFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Optional filters used to scope down the returned task invocations. The supported filter key is <code>STATUS</code> with the corresponding values <code>PENDING</code>, <code>IN_PROGRESS</code>, <code>SUCCESS</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, <code>CANCELLING</code>, and <code>CANCELLED</code>.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
