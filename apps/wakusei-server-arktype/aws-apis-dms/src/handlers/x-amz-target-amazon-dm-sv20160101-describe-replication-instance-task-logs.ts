import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeReplicationInstanceTaskLogsResponseSchema, StringSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs',
    description: 'Returns information about the task logs for the specified task.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      ReplicationInstanceArn: type(StringSchema).and(
        type('unknown').describe('The Amazon Resource Name (ARN) of the replication instance.'),
      ),
    }),
  )
  .output(DescribeReplicationInstanceTaskLogsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
