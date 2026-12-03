import { os } from '@orpc/server'
import { CancelStatementRequestSchema, CancelStatementResponseSchema } from '../components'

export const postXAmzTargetRedshiftDataCancelStatement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RedshiftData.CancelStatement',
    description:
      '<p>Cancels a running query. To be canceled, a query must be running. </p> <p>For more information about the Amazon Redshift Data API and CLI usage examples, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html">Using the Amazon Redshift Data API</a> in the <i>Amazon Redshift Management Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(CancelStatementRequestSchema)
  .output(CancelStatementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
