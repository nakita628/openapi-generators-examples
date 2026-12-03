import { os } from '@orpc/server'
import { SendMigrationDataSchema } from '../components'

export const putVmSendMigration = os
  .route({
    method: 'PUT',
    path: '/vm.send-migration',
    summary: 'Send a VM migration to URL',
    successStatus: 204,
    successDescription: 'The VM migration was started. The result is reported through events.',
  })
  .input(SendMigrationDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
