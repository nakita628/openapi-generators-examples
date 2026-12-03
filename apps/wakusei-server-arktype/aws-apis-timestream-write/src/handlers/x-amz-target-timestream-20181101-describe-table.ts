import { os } from '@orpc/server'
import { DescribeTableRequestSchema, DescribeTableResponseSchema } from '../components'

export const postXAmzTargetTimestream20181101DescribeTable = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.DescribeTable',
    description:
      'Returns information about the table, including the table name, database name, retention duration of the memory store and the magnetic store. <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html">Service quotas apply</a>. See <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.describe-table.html">code sample</a> for details. ',
    successDescription: 'Success',
  })
  .input(DescribeTableRequestSchema)
  .output(DescribeTableResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
