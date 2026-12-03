import { os } from '@orpc/server'
import { VmResizeSchema } from '../components'

export const putVmResize = os
  .route({
    method: 'PUT',
    path: '/vm.resize',
    summary: 'Resize the VM',
    successStatus: 204,
    successDescription: 'The VM instance was successfully resized.',
  })
  .input(VmResizeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
