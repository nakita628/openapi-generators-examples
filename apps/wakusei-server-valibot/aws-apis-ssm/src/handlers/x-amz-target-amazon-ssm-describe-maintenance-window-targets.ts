import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeMaintenanceWindowTargetsResultSchema,
  MaintenanceWindowFilterListSchema,
  MaintenanceWindowIdSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowTargets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets',
    description: 'Lists the targets registered with the maintenance window.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      WindowId: v.intersect([
        MaintenanceWindowIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the maintenance window whose targets should be retrieved.'),
        ),
      ]),
      Filters: v.optional(
        v.intersect([
          MaintenanceWindowFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Optional filters that can be used to narrow down the scope of the returned window targets. The supported filter keys are <code>Type</code>, <code>WindowTargetId</code>, and <code>OwnerInformation</code>.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeMaintenanceWindowTargetsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
