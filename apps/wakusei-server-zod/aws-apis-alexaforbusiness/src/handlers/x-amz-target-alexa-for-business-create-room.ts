import { os } from '@orpc/server'
import { CreateRoomRequestSchema, CreateRoomResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessCreateRoom = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.CreateRoom',
    description: 'Creates a room with the specified details.',
    successDescription: 'Success',
  })
  .input(CreateRoomRequestSchema)
  .output(CreateRoomResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
