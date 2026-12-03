import { os } from '@orpc/server'

export const putVmShutdown = os
  .route({
    method: 'PUT',
    path: '/vm.shutdown',
    summary: 'Shut the VM instance down.',
    successStatus: 204,
    successDescription: 'The VM instance successfully shut down.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
