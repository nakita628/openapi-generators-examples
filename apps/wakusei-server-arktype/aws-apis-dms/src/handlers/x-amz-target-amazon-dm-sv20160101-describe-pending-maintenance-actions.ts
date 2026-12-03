import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribePendingMaintenanceActionsResponseSchema,
  FilterListSchema,
  StringSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions',
    description: 'For internal use only',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      'ReplicationInstanceArn?': type(StringSchema).and(
        type('unknown').describe('The Amazon Resource Name (ARN) of the replication instance.'),
      ),
      'Filters?': type(FilterListSchema).and(type('unknown').describe('<p/>')),
    }),
  )
  .output(DescribePendingMaintenanceActionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
