import { os } from '@orpc/server'
import { DescribeQueriesRequestSchema, DescribeQueriesResponseSchema } from '../components'

export const postXAmzTargetLogs20140328DescribeQueries = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.DescribeQueries',
    description:
      'Returns a list of CloudWatch Logs Insights queries that are scheduled, running, or have been run recently in this account. You can request all queries or limit it to queries of a specific log group or queries with a certain status.',
    successDescription: 'Success',
  })
  .input(DescribeQueriesRequestSchema)
  .output(DescribeQueriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
