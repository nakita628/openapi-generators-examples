import { os } from '@orpc/server'
import { VmResizeZoneSchema } from '../components'

export const putVmResizeZone = os
  .route({
    method: 'PUT',
    path: '/vm.resize-zone',
    summary: 'Resize a memory zone',
    successStatus: 204,
    successDescription: 'The memory zone was successfully resized.',
  })
  .input(VmResizeZoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
