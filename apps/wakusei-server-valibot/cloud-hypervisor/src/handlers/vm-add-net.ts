import { os } from '@orpc/server'
import { NetConfigSchema, PciDeviceInfoSchema } from '../components'

export const putVmAddNet = os
  .route({
    method: 'PUT',
    path: '/vm.add-net',
    summary: 'Add a new network device to the VM',
    successDescription: 'The new device was successfully added to the VM instance.',
  })
  .input(NetConfigSchema)
  .output(PciDeviceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
