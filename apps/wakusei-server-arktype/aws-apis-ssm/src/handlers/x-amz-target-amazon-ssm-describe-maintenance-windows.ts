import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(MaintenanceWindowFilterListSchema).and(
        type('unknown').describe(
          'Optional filters used to narrow down the scope of the returned maintenance windows. Supported filter keys are <code>Name</code> and <code>Enabled</code>. For example, <code>Name=MyMaintenanceWindow</code> and <code>Enabled=True</code>.',
        ),
      ),
    }),
  )
  .output(DescribeMaintenanceWindowsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
