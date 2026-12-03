import { os } from '@orpc/server'
import { DeleteConnectorRequestSchema } from '../components'

export const postXAmzTargetTransferServiceDeleteConnector = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.DeleteConnector',
    description: "Deletes the agreement that's specified in the provided <code>ConnectorId</code>.",
    successDescription: 'Success',
  })
  .input(DeleteConnectorRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
