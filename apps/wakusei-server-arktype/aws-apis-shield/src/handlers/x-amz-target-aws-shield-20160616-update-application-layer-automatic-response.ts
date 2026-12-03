import { os } from '@orpc/server'
import {
  UpdateApplicationLayerAutomaticResponseRequestSchema,
  UpdateApplicationLayerAutomaticResponseResponseSchema,
} from '../components'

export const postXAmzTargetAWSShield20160616UpdateApplicationLayerAutomaticResponse = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse',
    description:
      'Updates an existing Shield Advanced automatic application layer DDoS mitigation configuration for the specified resource.',
    successDescription: 'Success',
  })
  .input(UpdateApplicationLayerAutomaticResponseRequestSchema)
  .output(UpdateApplicationLayerAutomaticResponseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
