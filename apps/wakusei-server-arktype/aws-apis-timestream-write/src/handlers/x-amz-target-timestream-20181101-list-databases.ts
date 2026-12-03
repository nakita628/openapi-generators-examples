import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListDatabasesResponseSchema } from '../components'

export const postXAmzTargetTimestream20181101ListDatabases = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.ListDatabases',
    description:
      'Returns a list of your Timestream databases. <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html">Service quotas apply</a>. See <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.list-db.html">code sample</a> for details. ',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListDatabasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
