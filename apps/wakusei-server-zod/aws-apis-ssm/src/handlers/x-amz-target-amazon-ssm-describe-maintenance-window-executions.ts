import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeMaintenanceWindowExecutionsResultSchema,
  MaintenanceWindowFilterListSchema,
  MaintenanceWindowIdSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutions',
    description:
      'Lists the executions of a maintenance window. This includes information about when the maintenance window was scheduled to be active, and information about tasks registered and run with the maintenance window.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      WindowId: z.intersection(
        MaintenanceWindowIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the maintenance window whose executions should be retrieved.',
          }),
      ),
      Filters: z
        .intersection(
          MaintenanceWindowFilterListSchema,
          z
            .any()
            .meta({
              description:
                '<p>Each entry in the array is a structure containing:</p> <ul> <li> <p>Key. A string between 1 and 128 characters. Supported keys include <code>ExecutedBefore</code> and <code>ExecutedAfter</code>.</p> </li> <li> <p>Values. An array of strings, each between 1 and 256 characters. Supported values are date/time strings in a valid ISO 8601 date/time format, such as <code>2021-11-04T05:00:00Z</code>.</p> </li> </ul>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeMaintenanceWindowExecutionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
