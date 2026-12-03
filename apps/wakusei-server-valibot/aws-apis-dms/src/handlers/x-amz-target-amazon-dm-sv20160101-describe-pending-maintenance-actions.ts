import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      ReplicationInstanceArn: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the replication instance.'),
          ),
        ]),
      ),
      Filters: v.optional(v.intersect([FilterListSchema, v.pipe(v.any(), v.description('<p/>'))])),
    }),
  )
  .output(DescribePendingMaintenanceActionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
