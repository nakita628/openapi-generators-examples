import { os } from '@orpc/server'
import { VmConfigSchema } from '../components'

export const putVmCreate = os
  .route({
    method: 'PUT',
    path: '/vm.create',
    summary:
      'Create the cloud-hypervisor Virtual Machine (VM) instance. The instance is not booted, only created.',
    successStatus: 204,
    successDescription: 'The VM instance was successfully created.',
  })
  .input(VmConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
