import { os } from '@orpc/server'
import { PciDeviceInfoSchema, VmAddUserDeviceSchema } from '../components'

export const putVmAddUserDevice = os
  .route({
    method: 'PUT',
    path: '/vm.add-user-device',
    summary: 'Add a new userspace device to the VM',
    successDescription: 'The new device was successfully added to the VM instance.',
  })
  .input(VmAddUserDeviceSchema)
  .output(PciDeviceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
