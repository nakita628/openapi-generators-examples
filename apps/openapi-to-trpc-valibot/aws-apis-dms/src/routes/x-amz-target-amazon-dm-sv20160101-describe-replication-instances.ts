import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeReplicationInstancesResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeReplicationInstancesRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeReplicationInstances: t.procedure
    .input(
      v.partial(
        v.object({
          MaxRecords: v.string(),
          Marker: v.string(),
          Filters: v.intersect([
            FilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Filters applied to replication instances.</p> <p>Valid filter names: replication-instance-arn | replication-instance-id | replication-instance-class | engine-version</p>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeReplicationInstancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
