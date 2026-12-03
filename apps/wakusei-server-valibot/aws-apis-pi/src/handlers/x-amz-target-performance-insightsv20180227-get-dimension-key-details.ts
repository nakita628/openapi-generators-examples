import { os } from '@orpc/server'
import {
  GetDimensionKeyDetailsRequestSchema,
  GetDimensionKeyDetailsResponseSchema,
} from '../components'

export const postXAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetails = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails',
    description:
      "Get the attributes of the specified dimension group for a DB instance or data source. For example, if you specify a SQL ID, <code>GetDimensionKeyDetails</code> retrieves the full text of the dimension <code>db.sql.statement</code> associated with this ID. This operation is useful because <code>GetResourceMetrics</code> and <code>DescribeDimensionKeys</code> don't support retrieval of large SQL statement text.",
    successDescription: 'Success',
  })
  .input(GetDimensionKeyDetailsRequestSchema)
  .output(GetDimensionKeyDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
