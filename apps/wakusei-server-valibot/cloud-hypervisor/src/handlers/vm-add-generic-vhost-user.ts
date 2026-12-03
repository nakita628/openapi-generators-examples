import { os } from '@orpc/server'
import { GenericVhostUserConfigSchema, PciDeviceInfoSchema } from '../components'

export const putVmAddGenericVhostUser = os
  .route({
    method: 'PUT',
    path: '/vm.add-generic-vhost-user',
    summary: 'Add a new generic vhost-user device to the VM',
    successDescription: 'The new device was successfully added to the VM instance.',
  })
  .input(GenericVhostUserConfigSchema)
  .output(PciDeviceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
