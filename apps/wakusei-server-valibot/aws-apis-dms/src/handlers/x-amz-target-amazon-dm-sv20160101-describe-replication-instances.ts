import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          FilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Filters applied to replication instances.</p> <p>Valid filter names: replication-instance-arn | replication-instance-id | replication-instance-class | engine-version</p>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeReplicationInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
