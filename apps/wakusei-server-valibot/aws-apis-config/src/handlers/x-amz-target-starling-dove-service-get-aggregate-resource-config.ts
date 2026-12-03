import { os } from '@orpc/server'
import {
  GetAggregateResourceConfigRequestSchema,
  GetAggregateResourceConfigResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceGetAggregateResourceConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.GetAggregateResourceConfig',
    description:
      'Returns configuration item that is aggregated for your specific resource in a specific source account and region.',
    successDescription: 'Success',
  })
  .input(GetAggregateResourceConfigRequestSchema)
  .output(GetAggregateResourceConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
