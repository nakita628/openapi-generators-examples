import { os } from '@orpc/server'
import {
  DeleteQueryDefinitionRequestSchema,
  DeleteQueryDefinitionResponseSchema,
} from '../components'

export const postXAmzTargetLogs20140328DeleteQueryDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.DeleteQueryDefinition',
    description:
      '<p>Deletes a saved CloudWatch Logs Insights query definition. A query definition contains details about a saved CloudWatch Logs Insights query.</p> <p>Each <code>DeleteQueryDefinition</code> operation can delete one query definition.</p> <p>You must have the <code>logs:DeleteQueryDefinition</code> permission to be able to perform this operation.</p>',
    successDescription: 'Success',
  })
  .input(DeleteQueryDefinitionRequestSchema)
  .output(DeleteQueryDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
