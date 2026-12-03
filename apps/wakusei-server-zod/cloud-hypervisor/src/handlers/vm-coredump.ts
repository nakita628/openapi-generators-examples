import { os } from '@orpc/server'
import { VmCoredumpDataSchema } from '../components'

export const putVmCoredump = os
  .route({
    method: 'PUT',
    path: '/vm.coredump',
    summary: 'Takes a VM coredump.',
    successStatus: 204,
    successDescription: 'The VM instance was successfully coredumped.',
  })
  .input(VmCoredumpDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
