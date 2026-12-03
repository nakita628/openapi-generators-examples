import { os } from '@orpc/server'
import { PrepareQueryRequestSchema, PrepareQueryResponseSchema } from '../components'

export const postXAmzTargetTimestream20181101PrepareQuery = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.PrepareQuery',
    description:
      'A synchronous operation that allows you to submit a query with parameters to be stored by Timestream for later running. Timestream only supports using this operation with the <code>PrepareQueryRequest$ValidateOnly</code> set to <code>true</code>. ',
    successDescription: 'Success',
  })
  .input(PrepareQueryRequestSchema)
  .output(PrepareQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
