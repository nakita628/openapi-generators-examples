import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeMaintenanceWindowsResultSchema,
  MaintenanceWindowFilterListSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindows = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindows',
    description: 'Retrieves the maintenance windows in an Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filters: z
        .intersection(
          MaintenanceWindowFilterListSchema,
          z
            .any()
            .meta({
              description:
                'Optional filters used to narrow down the scope of the returned maintenance windows. Supported filter keys are <code>Name</code> and <code>Enabled</code>. For example, <code>Name=MyMaintenanceWindow</code> and <code>Enabled=True</code>.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeMaintenanceWindowsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
