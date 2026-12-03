import { os } from '@orpc/server'
import { VmInfoSchema } from '../components'

export const getVmInfo = os
  .route({
    method: 'GET',
    path: '/vm.info',
    summary:
      'Returns general information about the cloud-hypervisor Virtual Machine (VM) instance.',
    successDescription: 'The VM information',
  })
  .output(VmInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
