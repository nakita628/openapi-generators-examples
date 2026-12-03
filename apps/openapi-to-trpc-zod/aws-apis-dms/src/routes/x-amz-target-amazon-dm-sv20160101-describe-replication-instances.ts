import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeReplicationInstancesResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeReplicationInstancesRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeReplicationInstances: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters applied to replication instances.</p> <p>Valid filter names: replication-instance-arn | replication-instance-id | replication-instance-class | engine-version</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeReplicationInstancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
