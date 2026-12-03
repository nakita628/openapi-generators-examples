import { os } from '@orpc/server'
import { ReceiveMigrationDataSchema } from '../components'

export const putVmReceiveMigration = os
  .route({
    method: 'PUT',
    path: '/vm.receive-migration',
    summary: 'Receive a VM migration from URL',
    successStatus: 204,
    successDescription: 'The VM migration was successfully received.',
  })
  .input(ReceiveMigrationDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
