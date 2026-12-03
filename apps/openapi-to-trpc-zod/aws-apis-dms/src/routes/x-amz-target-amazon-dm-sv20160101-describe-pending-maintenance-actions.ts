import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribePendingMaintenanceActionsResponseSchema,
  FilterListSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActionsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
