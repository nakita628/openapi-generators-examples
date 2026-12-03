import { os } from '@orpc/server'

export const putVmmShutdown = os
  .route({
    method: 'PUT',
    path: '/vmm.shutdown',
    summary: 'Shuts the cloud-hypervisor VMM.',
    successStatus: 204,
    successDescription: 'The VMM successfully shutdown.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
