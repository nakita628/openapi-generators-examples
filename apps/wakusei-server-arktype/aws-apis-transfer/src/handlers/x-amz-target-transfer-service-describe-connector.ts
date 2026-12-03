import { os } from '@orpc/server'
import { DescribeConnectorRequestSchema, DescribeConnectorResponseSchema } from '../components'

export const postXAmzTargetTransferServiceDescribeConnector = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.DescribeConnector',
    description: "Describes the connector that's identified by the <code>ConnectorId.</code> ",
    successDescription: 'Success',
  })
  .input(DescribeConnectorRequestSchema)
  .output(DescribeConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
