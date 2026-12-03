import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      ReplicationInstanceArn: z
        .intersection(
          StringSchema,
          z
            .any()
            .meta({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
        )
        .exactOptional(),
      Filters: z
        .intersection(FilterListSchema, z.any().meta({ description: '<p/>' }))
        .exactOptional(),
    }),
  )
  .output(DescribePendingMaintenanceActionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
