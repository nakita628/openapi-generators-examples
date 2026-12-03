import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeReplicationSubnetGroupsResponseSchema, FilterListSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups',
    description: 'Returns information about the replication subnet groups.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          FilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Filters applied to replication subnet groups.</p> <p>Valid filter names: replication-subnet-group-id</p>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeReplicationSubnetGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
