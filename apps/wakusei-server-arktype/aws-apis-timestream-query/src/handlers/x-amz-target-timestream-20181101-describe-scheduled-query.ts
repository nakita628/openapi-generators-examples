import { os } from '@orpc/server'
import {
  DescribeScheduledQueryRequestSchema,
  DescribeScheduledQueryResponseSchema,
} from '../components'

export const postXAmzTargetTimestream20181101DescribeScheduledQuery = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery',
    description: 'Provides detailed information about a scheduled query.',
    successDescription: 'Success',
  })
  .input(DescribeScheduledQueryRequestSchema)
  .output(DescribeScheduledQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
