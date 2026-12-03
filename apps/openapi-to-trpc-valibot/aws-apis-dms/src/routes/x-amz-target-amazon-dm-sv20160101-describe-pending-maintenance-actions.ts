import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribePendingMaintenanceActionsResponseSchema,
  FilterListSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActionsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActions: t.procedure
    .input(
      v.partial(
        v.object({
          MaxRecords: v.string(),
          Marker: v.string(),
          ReplicationInstanceArn: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description('The Amazon Resource Name (ARN) of the replication instance.'),
            ),
          ]),
          Filters: v.intersect([FilterListSchema, v.pipe(v.any(), v.description('<p/>'))]),
        }),
      ),
    )
    .output(DescribePendingMaintenanceActionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
