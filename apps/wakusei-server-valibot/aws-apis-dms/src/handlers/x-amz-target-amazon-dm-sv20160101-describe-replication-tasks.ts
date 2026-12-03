import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          FilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Filters applied to replication tasks.</p> <p>Valid filter names: replication-task-arn | replication-task-id | migration-type | endpoint-arn | replication-instance-arn</p>',
            ),
          ),
        ]),
      ),
      WithoutSettings: v.optional(
        v.intersect([
          BooleanOptionalSchema,
          v.pipe(
            v.any(),
            v.description(
              'An option to set to avoid returning information about settings. Use this to reduce overhead when setting information is too large. To use this option, choose <code>true</code>; otherwise, choose <code>false</code> (the default).',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeReplicationTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
