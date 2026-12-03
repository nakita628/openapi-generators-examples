import { os } from '@orpc/server'
import { RestoreConfigSchema } from '../components'

export const putVmRestore = os
  .route({
    method: 'PUT',
    path: '/vm.restore',
    summary: 'Restore a VM from a snapshot.',
    successStatus: 204,
    successDescription: 'The VM instance was successfully restored.',
  })
  .input(RestoreConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
