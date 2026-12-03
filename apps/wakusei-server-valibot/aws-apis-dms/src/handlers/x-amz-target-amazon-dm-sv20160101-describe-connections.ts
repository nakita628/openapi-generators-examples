import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          FilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The filters applied to the connection.</p> <p>Valid filter names: endpoint-arn | replication-instance-arn</p>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeConnectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
