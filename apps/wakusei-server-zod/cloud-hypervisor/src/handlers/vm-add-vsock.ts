import { os } from '@orpc/server'
import { PciDeviceInfoSchema, VsockConfigSchema } from '../components'

export const putVmAddVsock = os
  .route({
    method: 'PUT',
    path: '/vm.add-vsock',
    summary: 'Add a new vsock device to the VM',
    successDescription: 'The new device was successfully added to the VM instance.',
  })
  .input(VsockConfigSchema)
  .output(PciDeviceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
