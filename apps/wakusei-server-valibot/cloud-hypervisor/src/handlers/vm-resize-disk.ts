import { os } from '@orpc/server'
import { VmResizeDiskSchema } from '../components'

export const putVmResizeDisk = os
  .route({
    method: 'PUT',
    path: '/vm.resize-disk',
    summary: 'Resize a disk',
    description: 'Requires a booted VM.',
    successStatus: 204,
    successDescription: 'The disk was successfully resized.',
  })
  .input(VmResizeDiskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
