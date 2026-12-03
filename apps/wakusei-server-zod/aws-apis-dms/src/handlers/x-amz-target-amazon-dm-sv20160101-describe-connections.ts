import { os } from '@orpc/server'
import * as z from 'zod'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
