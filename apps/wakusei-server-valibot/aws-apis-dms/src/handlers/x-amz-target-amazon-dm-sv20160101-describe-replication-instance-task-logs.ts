import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeReplicationInstanceTaskLogsResponseSchema, StringSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs',
    description: 'Returns information about the task logs for the specified task.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      ReplicationInstanceArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the replication instance.'),
        ),
      ]),
    }),
  )
  .output(DescribeReplicationInstanceTaskLogsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
