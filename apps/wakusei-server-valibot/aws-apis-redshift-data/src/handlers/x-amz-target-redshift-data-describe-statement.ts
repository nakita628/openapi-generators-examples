import { os } from '@orpc/server'
import { DescribeStatementRequestSchema, DescribeStatementResponseSchema } from '../components'

export const postXAmzTargetRedshiftDataDescribeStatement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RedshiftData.DescribeStatement',
    description:
      '<p>Describes the details about a specific instance when a query was run by the Amazon Redshift Data API. The information includes when the query started, when it finished, the query status, the number of rows returned, and the SQL statement. </p> <p>For more information about the Amazon Redshift Data API and CLI usage examples, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html">Using the Amazon Redshift Data API</a> in the <i>Amazon Redshift Management Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(DescribeStatementRequestSchema)
  .output(DescribeStatementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
