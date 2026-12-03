import { os } from '@orpc/server'
import {
  GetQueryRuntimeStatisticsInputSchema,
  GetQueryRuntimeStatisticsOutputSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaGetQueryRuntimeStatistics = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics',
    description:
      'Returns query execution runtime statistics related to a single execution of a query if you have access to the workgroup in which the query ran. Query execution runtime statistics are returned only when <a>QueryExecutionStatus$State</a> is in a SUCCEEDED or FAILED state. Stage-level input and output row count and data size statistics are not shown when a query has row-level filters defined in Lake Formation.',
    successDescription: 'Success',
  })
  .input(GetQueryRuntimeStatisticsInputSchema)
  .output(GetQueryRuntimeStatisticsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
