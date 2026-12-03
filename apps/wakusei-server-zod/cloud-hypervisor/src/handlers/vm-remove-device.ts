import { os } from '@orpc/server'
import { VmRemoveDeviceSchema } from '../components'

export const putVmRemoveDevice = os
  .route({
    method: 'PUT',
    path: '/vm.remove-device',
    summary: 'Remove a device from the VM',
    successStatus: 204,
    successDescription: 'The device was successfully removed from the VM instance.',
  })
  .input(VmRemoveDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
