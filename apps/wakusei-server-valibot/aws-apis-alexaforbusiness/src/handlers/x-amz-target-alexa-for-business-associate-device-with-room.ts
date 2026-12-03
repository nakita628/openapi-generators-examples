import { os } from '@orpc/server'
import {
  AssociateDeviceWithRoomRequestSchema,
  AssociateDeviceWithRoomResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessAssociateDeviceWithRoom = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom',
    description:
      'Associates a device with a given room. This applies all the settings from the room profile to the device, and all the skills in any skill groups added to that room. This operation requires the device to be online, or else a manual sync is required. ',
    successDescription: 'Success',
  })
  .input(AssociateDeviceWithRoomRequestSchema)
  .output(AssociateDeviceWithRoomResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
