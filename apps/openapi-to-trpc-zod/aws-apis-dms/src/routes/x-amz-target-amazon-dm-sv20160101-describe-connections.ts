import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeConnectionsResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeConnectionsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeConnections: t.procedure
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
                  '<p>The filters applied to the connection.</p> <p>Valid filter names: endpoint-arn | replication-instance-arn</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeConnectionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
