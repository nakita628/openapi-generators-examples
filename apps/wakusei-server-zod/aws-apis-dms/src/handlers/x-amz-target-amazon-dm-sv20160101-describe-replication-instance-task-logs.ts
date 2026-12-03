import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeReplicationInstanceTaskLogsResponseSchema, StringSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs',
    description: 'Returns information about the task logs for the specified task.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      ReplicationInstanceArn: z.intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
      ),
    }),
  )
  .output(DescribeReplicationInstanceTaskLogsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
