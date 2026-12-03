import { os } from '@orpc/server'
import {
  DisassociateDiscoveredResourceRequestSchema,
  DisassociateDiscoveredResourceResultSchema,
} from '../components'

export const postXAmzTargetAWSMigrationHubDisassociateDiscoveredResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource',
    description:
      'Disassociate an Application Discovery Service discovered resource from a migration task.',
    successDescription: 'Success',
  })
  .input(DisassociateDiscoveredResourceRequestSchema)
  .output(DisassociateDiscoveredResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
