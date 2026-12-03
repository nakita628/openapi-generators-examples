import { os } from '@orpc/server'
import { ConfirmConnectionRequestSchema, ConfirmConnectionResponseSchema } from '../components'

export const postXAmzTargetOvertureServiceConfirmConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.ConfirmConnection',
    description:
      '<p>Confirms the creation of the specified hosted connection on an interconnect.</p> <p>Upon creation, the hosted connection is initially in the <code>Ordering</code> state, and remains in this state until the owner confirms creation of the hosted connection.</p>',
    successDescription: 'Success',
  })
  .input(ConfirmConnectionRequestSchema)
  .output(ConfirmConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
