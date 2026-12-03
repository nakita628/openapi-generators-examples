import { os } from '@orpc/server'
import { PciDeviceInfoSchema, VdpaConfigSchema } from '../components'

export const putVmAddVdpa = os
  .route({
    method: 'PUT',
    path: '/vm.add-vdpa',
    summary: 'Add a new vDPA device to the VM',
    successDescription: 'The new vDPA device was successfully added to the VM instance.',
  })
  .input(VdpaConfigSchema)
  .output(PciDeviceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
