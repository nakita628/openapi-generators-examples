import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeReplicationSubnetGroupsResponseSchema, FilterListSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups',
    description: 'Returns information about the replication subnet groups.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
