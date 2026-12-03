import { os } from '@orpc/server'
import { CancelQueryRequestSchema, CancelQueryResponseSchema } from '../components'

export const postXAmzTargetTimestream20181101CancelQuery = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.CancelQuery',
    description:
      ' Cancels a query that has been issued. Cancellation is provided only if the query has not completed running before the cancellation request was issued. Because cancellation is an idempotent operation, subsequent cancellation requests will return a <code>CancellationMessage</code>, indicating that the query has already been canceled. See <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.cancel-query.html">code sample</a> for details. ',
    successDescription: 'Success',
  })
  .input(CancelQueryRequestSchema)
  .output(CancelQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
