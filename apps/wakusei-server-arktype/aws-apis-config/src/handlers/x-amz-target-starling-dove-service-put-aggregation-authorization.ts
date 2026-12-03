import { os } from '@orpc/server'
import {
  PutAggregationAuthorizationRequestSchema,
  PutAggregationAuthorizationResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServicePutAggregationAuthorization = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.PutAggregationAuthorization',
    description:
      '<p>Authorizes the aggregator account and region to collect data from the source account and region. </p> <note> <p> <code>PutAggregationAuthorization</code> is an idempotent API. Subsequent requests won’t create a duplicate resource if one was already created. If a following request has different <code>tags</code> values, Config will ignore these differences and treat it as an idempotent request of the previous. In this case, <code>tags</code> will not be updated, even if they are different.</p> </note>',
    successDescription: 'Success',
  })
  .input(PutAggregationAuthorizationRequestSchema)
  .output(PutAggregationAuthorizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
