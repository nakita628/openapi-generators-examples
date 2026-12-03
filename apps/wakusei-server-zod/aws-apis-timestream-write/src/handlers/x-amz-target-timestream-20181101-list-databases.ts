import { os } from '@orpc/server'
import * as z from 'zod'
import { ListDatabasesResponseSchema } from '../components'

export const postXAmzTargetTimestream20181101ListDatabases = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.ListDatabases',
    description:
      'Returns a list of your Timestream databases. <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html">Service quotas apply</a>. See <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.list-db.html">code sample</a> for details. ',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListDatabasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
