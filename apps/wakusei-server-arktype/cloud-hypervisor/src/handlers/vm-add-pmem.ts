import { os } from '@orpc/server'
import { PciDeviceInfoSchema, PmemConfigSchema } from '../components'

export const putVmAddPmem = os
  .route({
    method: 'PUT',
    path: '/vm.add-pmem',
    summary: 'Add a new pmem device to the VM',
    successDescription: 'The new device was successfully added to the VM instance.',
  })
  .input(PmemConfigSchema)
  .output(PciDeviceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
