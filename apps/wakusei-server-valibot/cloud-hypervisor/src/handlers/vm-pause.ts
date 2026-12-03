import { os } from '@orpc/server'

export const putVmPause = os
  .route({
    method: 'PUT',
    path: '/vm.pause',
    summary: 'Pause a previously booted VM instance.',
    successStatus: 204,
    successDescription: 'The VM instance successfully paused.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
