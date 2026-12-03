import { os } from '@orpc/server'
import {
  DescribeQueryDefinitionsRequestSchema,
  DescribeQueryDefinitionsResponseSchema,
} from '../components'

export const postXAmzTargetLogs20140328DescribeQueryDefinitions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions',
    description:
      '<p>This operation returns a paginated list of your saved CloudWatch Logs Insights query definitions.</p> <p>You can use the <code>queryDefinitionNamePrefix</code> parameter to limit the results to only the query definitions that have names that start with a certain string.</p>',
    successDescription: 'Success',
  })
  .input(DescribeQueryDefinitionsRequestSchema)
  .output(DescribeQueryDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
