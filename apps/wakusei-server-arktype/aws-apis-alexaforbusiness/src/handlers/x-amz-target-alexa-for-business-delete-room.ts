import { os } from '@orpc/server'
import { DeleteRoomRequestSchema, DeleteRoomResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessDeleteRoom = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.DeleteRoom',
    description: 'Deletes a room by the room ARN.',
    successDescription: 'Success',
  })
  .input(DeleteRoomRequestSchema)
  .output(DeleteRoomResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
