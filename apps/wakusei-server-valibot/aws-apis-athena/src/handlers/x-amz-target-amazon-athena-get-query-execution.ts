import { os } from '@orpc/server'
import { GetQueryExecutionInputSchema, GetQueryExecutionOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaGetQueryExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.GetQueryExecution',
    description:
      'Returns information about a single execution of a query if you have access to the workgroup in which the query ran. Each time a query executes, information about the query execution is saved with a unique ID.',
    successDescription: 'Success',
  })
  .input(GetQueryExecutionInputSchema)
  .output(GetQueryExecutionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
