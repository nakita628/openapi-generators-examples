import { os } from '@orpc/server'
import {
  GetEventPredictionMetadataRequestSchema,
  GetEventPredictionMetadataResultSchema,
} from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeGetEventPredictionMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetEventPredictionMetadata',
    description:
      ' Gets details of the past fraud predictions for the specified event ID, event type, detector ID, and detector version ID that was generated in the specified time period. ',
    successDescription: 'Success',
  })
  .input(GetEventPredictionMetadataRequestSchema)
  .output(GetEventPredictionMetadataResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
