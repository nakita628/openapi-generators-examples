import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeReplicationSubnetGroupsResponseSchema, FilterListSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups',
    description: 'Returns information about the replication subnet groups.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      'Filters?': type(FilterListSchema).and(
        type('unknown').describe(
          '<p>Filters applied to replication subnet groups.</p> <p>Valid filter names: replication-subnet-group-id</p>',
        ),
      ),
    }),
  )
  .output(DescribeReplicationSubnetGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
