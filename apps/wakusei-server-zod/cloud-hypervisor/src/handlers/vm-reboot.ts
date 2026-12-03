import { os } from '@orpc/server'

export const putVmReboot = os
  .route({
    method: 'PUT',
    path: '/vm.reboot',
    summary: 'Reboot the VM instance.',
    successStatus: 204,
    successDescription: 'The VM instance successfully rebooted.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
