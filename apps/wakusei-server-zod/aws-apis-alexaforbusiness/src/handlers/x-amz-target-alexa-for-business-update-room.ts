import { os } from '@orpc/server'
import { UpdateRoomRequestSchema, UpdateRoomResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessUpdateRoom = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.UpdateRoom',
    description: 'Updates room details by room ARN.',
    successDescription: 'Success',
  })
  .input(UpdateRoomRequestSchema)
  .output(UpdateRoomResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
