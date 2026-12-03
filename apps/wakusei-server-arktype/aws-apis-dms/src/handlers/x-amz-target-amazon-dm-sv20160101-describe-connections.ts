import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeConnectionsResponseSchema, FilterListSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeConnections = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeConnections',
    description:
      'Describes the status of the connections that have been made between the replication instance and an endpoint. Connections are created when you test an endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      'Filters?': type(FilterListSchema).and(
        type('unknown').describe(
          '<p>The filters applied to the connection.</p> <p>Valid filter names: endpoint-arn | replication-instance-arn</p>',
        ),
      ),
    }),
  )
  .output(DescribeConnectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
