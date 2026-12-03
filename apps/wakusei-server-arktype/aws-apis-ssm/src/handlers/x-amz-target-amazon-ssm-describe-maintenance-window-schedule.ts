import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribeMaintenanceWindowScheduleResultSchema,
  MaintenanceWindowIdSchema,
  MaintenanceWindowResourceTypeSchema,
  PatchOrchestratorFilterListSchema,
  TargetsSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowSchedule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule',
    description: 'Retrieves information about upcoming executions of a maintenance window.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'WindowId?': type(MaintenanceWindowIdSchema).and(
        type('unknown').describe('The ID of the maintenance window to retrieve information about.'),
      ),
      'Targets?': type(TargetsSchema).and(
        type('unknown').describe(
          'The managed node ID or key-value pair to retrieve information about.',
        ),
      ),
      'ResourceType?': type(MaintenanceWindowResourceTypeSchema).and(
        type('unknown').describe(
          'The type of resource you want to retrieve information about. For example, <code>INSTANCE</code>.',
        ),
      ),
      'Filters?': type(PatchOrchestratorFilterListSchema).and(
        type('unknown').describe(
          'Filters used to limit the range of results. For example, you can limit maintenance window executions to only those scheduled before or after a certain date and time.',
        ),
      ),
    }),
  )
  .output(DescribeMaintenanceWindowScheduleResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
