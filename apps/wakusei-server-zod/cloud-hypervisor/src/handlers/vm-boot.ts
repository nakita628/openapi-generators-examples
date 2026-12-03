import { os } from '@orpc/server'

export const putVmBoot = os
  .route({
    method: 'PUT',
    path: '/vm.boot',
    summary: 'Boot the previously created VM instance.',
    successStatus: 204,
    successDescription: 'The VM instance successfully booted.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
