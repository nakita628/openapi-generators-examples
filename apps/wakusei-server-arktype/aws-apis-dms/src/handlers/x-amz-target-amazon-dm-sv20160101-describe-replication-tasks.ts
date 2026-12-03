import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      'Filters?': type(FilterListSchema).and(
        type('unknown').describe(
          '<p>Filters applied to replication tasks.</p> <p>Valid filter names: replication-task-arn | replication-task-id | migration-type | endpoint-arn | replication-instance-arn</p>',
        ),
      ),
      'WithoutSettings?': type(BooleanOptionalSchema).and(
        type('unknown').describe(
          'An option to set to avoid returning information about settings. Use this to reduce overhead when setting information is too large. To use this option, choose <code>true</code>; otherwise, choose <code>false</code> (the default).',
        ),
      ),
    }),
  )
  .output(DescribeReplicationTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
