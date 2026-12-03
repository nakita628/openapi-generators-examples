import { os } from '@orpc/server'
import { CreateConnectorRequestSchema, CreateConnectorResponseSchema } from '../components'

export const postXAmzTargetTransferServiceCreateConnector = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.CreateConnector',
    description:
      'Creates the connector, which captures the parameters for an outbound connection for the AS2 protocol. The connector is required for sending files to an externally hosted AS2 server. For more details about connectors, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/create-b2b-server.html#configure-as2-connector">Create AS2 connectors</a>.',
    successDescription: 'Success',
  })
  .input(CreateConnectorRequestSchema)
  .output(CreateConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
