import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeReplicationInstancesResponseSchema, FilterListSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances',
    description:
      'Returns information about replication instances for your account in the current region.',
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
                '<p>Filters applied to replication instances.</p> <p>Valid filter names: replication-instance-arn | replication-instance-id | replication-instance-class | engine-version</p>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeReplicationInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
