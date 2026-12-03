import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      WindowId: v.optional(
        v.intersect([
          MaintenanceWindowIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the maintenance window to retrieve information about.'),
          ),
        ]),
      ),
      Targets: v.optional(
        v.intersect([
          TargetsSchema,
          v.pipe(
            v.any(),
            v.description('The managed node ID or key-value pair to retrieve information about.'),
          ),
        ]),
      ),
      ResourceType: v.optional(
        v.intersect([
          MaintenanceWindowResourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of resource you want to retrieve information about. For example, <code>INSTANCE</code>.',
            ),
          ),
        ]),
      ),
      Filters: v.optional(
        v.intersect([
          PatchOrchestratorFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters used to limit the range of results. For example, you can limit maintenance window executions to only those scheduled before or after a certain date and time.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeMaintenanceWindowScheduleResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
