import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeReplicationSubnetGroupsResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroupsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroups: t.procedure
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
                '<p>Filters applied to replication subnet groups.</p> <p>Valid filter names: replication-subnet-group-id</p>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeReplicationSubnetGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
