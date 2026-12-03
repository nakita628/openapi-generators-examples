import { os } from '@orpc/server'
import {
  StartDataCollectionByAgentIdsRequestSchema,
  StartDataCollectionByAgentIdsResponseSchema,
} from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101StartDataCollectionByAgentIds = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds',
    description: 'Instructs the specified agents or connectors to start collecting data.',
    successDescription: 'Success',
  })
  .input(StartDataCollectionByAgentIdsRequestSchema)
  .output(StartDataCollectionByAgentIdsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
