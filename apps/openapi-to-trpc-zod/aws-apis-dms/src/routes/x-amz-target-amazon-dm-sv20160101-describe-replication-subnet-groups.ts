import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeReplicationSubnetGroupsResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroupsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroups: t.procedure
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
                  '<p>Filters applied to replication subnet groups.</p> <p>Valid filter names: replication-subnet-group-id</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeReplicationSubnetGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
