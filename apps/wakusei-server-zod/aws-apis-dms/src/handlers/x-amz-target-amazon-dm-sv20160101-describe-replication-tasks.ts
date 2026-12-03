import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BooleanOptionalSchema,
  DescribeReplicationTasksResponseSchema,
  FilterListSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationTasks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks',
    description:
      'Returns information about replication tasks for your account in the current region.',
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
                '<p>Filters applied to replication tasks.</p> <p>Valid filter names: replication-task-arn | replication-task-id | migration-type | endpoint-arn | replication-instance-arn</p>',
            }),
        )
        .exactOptional(),
      WithoutSettings: z
        .intersection(
          BooleanOptionalSchema,
          z
            .any()
            .meta({
              description:
                'An option to set to avoid returning information about settings. Use this to reduce overhead when setting information is too large. To use this option, choose <code>true</code>; otherwise, choose <code>false</code> (the default).',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeReplicationTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
