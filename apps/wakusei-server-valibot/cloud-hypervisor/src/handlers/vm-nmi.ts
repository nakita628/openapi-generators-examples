import { os } from '@orpc/server'

export const putVmNmi = os
  .route({
    method: 'PUT',
    path: '/vm.nmi',
    summary: 'Inject an NMI.',
    successStatus: 204,
    successDescription: 'The NMI successfully injected.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
