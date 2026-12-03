import { os } from '@orpc/server'
import { PutQueryDefinitionRequestSchema, PutQueryDefinitionResponseSchema } from '../components'

export const postXAmzTargetLogs20140328PutQueryDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.PutQueryDefinition',
    description:
      '<p>Creates or updates a query definition for CloudWatch Logs Insights. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html">Analyzing Log Data with CloudWatch Logs Insights</a>.</p> <p>To update a query definition, specify its <code>queryDefinitionId</code> in your request. The values of <code>name</code>, <code>queryString</code>, and <code>logGroupNames</code> are changed to the values that you specify in your update operation. No current values are retained from the current query definition. For example, imagine updating a current query definition that includes log groups. If you don\'t specify the <code>logGroupNames</code> parameter in your update operation, the query definition changes to contain no log groups.</p> <p>You must have the <code>logs:PutQueryDefinition</code> permission to be able to perform this operation.</p>',
    successDescription: 'Success',
  })
  .input(PutQueryDefinitionRequestSchema)
  .output(PutQueryDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
