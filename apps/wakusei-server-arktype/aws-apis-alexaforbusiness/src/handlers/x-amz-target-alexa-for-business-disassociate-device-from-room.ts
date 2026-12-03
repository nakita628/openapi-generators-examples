import { os } from '@orpc/server'
import {
  DisassociateDeviceFromRoomRequestSchema,
  DisassociateDeviceFromRoomResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessDisassociateDeviceFromRoom = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom',
    description:
      'Disassociates a device from its current room. The device continues to be connected to the Wi-Fi network and is still registered to the account. The device settings and skills are removed from the room.',
    successDescription: 'Success',
  })
  .input(DisassociateDeviceFromRoomRequestSchema)
  .output(DisassociateDeviceFromRoomResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
