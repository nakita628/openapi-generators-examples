import { os } from '@orpc/server'
import {
  StopDataCollectionByAgentIdsRequestSchema,
  StopDataCollectionByAgentIdsResponseSchema,
} from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101StopDataCollectionByAgentIds = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds',
    description: 'Instructs the specified agents or connectors to stop collecting data.',
    successDescription: 'Success',
  })
  .input(StopDataCollectionByAgentIdsRequestSchema)
  .output(StopDataCollectionByAgentIdsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
