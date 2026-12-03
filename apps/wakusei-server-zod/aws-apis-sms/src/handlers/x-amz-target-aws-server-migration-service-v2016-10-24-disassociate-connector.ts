import { os } from '@orpc/server'
import {
  DisassociateConnectorRequestSchema,
  DisassociateConnectorResponseSchema,
} from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024DisassociateConnector = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector',
    description:
      '<p>Disassociates the specified connector from Server Migration Service.</p> <p>After you disassociate a connector, it is no longer available to support replication jobs.</p>',
    successDescription: 'Success',
  })
  .input(DisassociateConnectorRequestSchema)
  .output(DisassociateConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
