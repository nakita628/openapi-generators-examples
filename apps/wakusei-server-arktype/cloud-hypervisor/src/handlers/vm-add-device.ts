import { os } from '@orpc/server'
import { DeviceConfigSchema, PciDeviceInfoSchema } from '../components'

export const putVmAddDevice = os
  .route({
    method: 'PUT',
    path: '/vm.add-device',
    summary: 'Add a new device to the VM',
    successDescription: 'The new device was successfully added to the VM instance.',
  })
  .input(DeviceConfigSchema)
  .output(PciDeviceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
