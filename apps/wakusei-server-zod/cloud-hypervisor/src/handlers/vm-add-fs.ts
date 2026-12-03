import { os } from '@orpc/server'
import { FsConfigSchema, PciDeviceInfoSchema } from '../components'

export const putVmAddFs = os
  .route({
    method: 'PUT',
    path: '/vm.add-fs',
    summary: 'Add a new virtio-fs device to the VM',
    successDescription: 'The new device was successfully added to the VM instance.',
  })
  .input(FsConfigSchema)
  .output(PciDeviceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
