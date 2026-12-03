import { os } from '@orpc/server'

export const putVmResume = os
  .route({
    method: 'PUT',
    path: '/vm.resume',
    summary: 'Resume a previously paused VM instance.',
    successStatus: 204,
    successDescription: 'The VM instance successfully resumed.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
