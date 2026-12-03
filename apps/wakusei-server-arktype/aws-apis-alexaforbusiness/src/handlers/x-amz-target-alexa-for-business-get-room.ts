import { os } from '@orpc/server'
import { GetRoomRequestSchema, GetRoomResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessGetRoom = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.GetRoom',
    description: 'Gets room details by room ARN.',
    successDescription: 'Success',
  })
  .input(GetRoomRequestSchema)
  .output(GetRoomResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
