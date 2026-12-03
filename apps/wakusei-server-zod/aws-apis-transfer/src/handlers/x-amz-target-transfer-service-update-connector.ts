import { os } from '@orpc/server'
import { UpdateConnectorRequestSchema, UpdateConnectorResponseSchema } from '../components'

export const postXAmzTargetTransferServiceUpdateConnector = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.UpdateConnector',
    description:
      'Updates some of the parameters for an existing connector. Provide the <code>ConnectorId</code> for the connector that you want to update, along with the new values for the parameters to update.',
    successDescription: 'Success',
  })
  .input(UpdateConnectorRequestSchema)
  .output(UpdateConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
