import { os } from '@orpc/server'
import {
  AssociateDiscoveredResourceRequestSchema,
  AssociateDiscoveredResourceResultSchema,
} from '../components'

export const postXAmzTargetAWSMigrationHubAssociateDiscoveredResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource',
    description:
      'Associates a discovered resource ID from Application Discovery Service with a migration task.',
    successDescription: 'Success',
  })
  .input(AssociateDiscoveredResourceRequestSchema)
  .output(AssociateDiscoveredResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
