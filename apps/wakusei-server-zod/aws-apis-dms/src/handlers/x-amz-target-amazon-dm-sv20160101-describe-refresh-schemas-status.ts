import { os } from '@orpc/server'
import {
  DescribeRefreshSchemasStatusMessageSchema,
  DescribeRefreshSchemasStatusResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus',
    description: 'Returns the status of the RefreshSchemas operation.',
    successDescription: 'Success',
  })
  .input(DescribeRefreshSchemasStatusMessageSchema)
  .output(DescribeRefreshSchemasStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
