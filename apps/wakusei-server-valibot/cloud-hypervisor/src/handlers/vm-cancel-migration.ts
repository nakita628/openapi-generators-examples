import { os } from '@orpc/server'

export const putVmCancelMigration = os
  .route({
    method: 'PUT',
    path: '/vm.cancel-migration',
    summary: 'Cancel an ongoing VM migration',
    description:
      'Requests the cancellation of an ongoing migration on a best effort basis. A successful response only indicates that the request was accepted, not that the migration was actually cancelled: The migration may have progressed too far to be stopped. The actual outcome must be observed externally via the event monitor.\n',
    successStatus: 204,
    successDescription: 'The cancellation request was successfully submitted.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
