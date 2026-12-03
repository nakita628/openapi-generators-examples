import { os } from '@orpc/server'

export const putVmDelete = os
  .route({
    method: 'PUT',
    path: '/vm.delete',
    summary: 'Delete the cloud-hypervisor Virtual Machine (VM) instance.',
    successStatus: 204,
    successDescription: 'The VM instance was successfully deleted.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
