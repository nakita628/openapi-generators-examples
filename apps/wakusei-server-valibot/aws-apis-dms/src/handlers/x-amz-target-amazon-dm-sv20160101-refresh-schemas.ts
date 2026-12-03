import { os } from '@orpc/server'
import { RefreshSchemasMessageSchema, RefreshSchemasResponseSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101RefreshSchemas = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas',
    description:
      'Populates the schema for the specified endpoint. This is an asynchronous operation and can take several minutes. You can check the status of this operation by calling the DescribeRefreshSchemasStatus operation.',
    successDescription: 'Success',
  })
  .input(RefreshSchemasMessageSchema)
  .output(RefreshSchemasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
