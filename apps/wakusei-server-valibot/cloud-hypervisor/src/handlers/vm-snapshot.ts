import { os } from '@orpc/server'
import { VmSnapshotConfigSchema } from '../components'

export const putVmSnapshot = os
  .route({
    method: 'PUT',
    path: '/vm.snapshot',
    summary: 'Returns a VM snapshot.',
    successStatus: 204,
    successDescription: 'The VM instance was successfully snapshotted.',
  })
  .input(VmSnapshotConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
