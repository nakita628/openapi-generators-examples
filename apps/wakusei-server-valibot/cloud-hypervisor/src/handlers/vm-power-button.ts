import { os } from '@orpc/server'

export const putVmPowerButton = os
  .route({
    method: 'PUT',
    path: '/vm.power-button',
    summary: 'Trigger a power button in the VM',
    successStatus: 204,
    successDescription: 'Power button successfully triggered in the VM',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
