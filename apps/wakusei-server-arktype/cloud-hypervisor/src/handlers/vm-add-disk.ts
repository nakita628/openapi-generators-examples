import { os } from '@orpc/server'
import { DiskConfigSchema, PciDeviceInfoSchema } from '../components'

export const putVmAddDisk = os
  .route({
    method: 'PUT',
    path: '/vm.add-disk',
    summary: 'Add a new disk to the VM',
    successDescription: 'The new disk was successfully added to the VM instance.',
  })
  .input(DiskConfigSchema)
  .output(PciDeviceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
