import { os } from '@orpc/server'
import {
  DeleteRemediationConfigurationRequestSchema,
  DeleteRemediationConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDeleteRemediationConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DeleteRemediationConfiguration',
    description: 'Deletes the remediation configuration.',
    successDescription: 'Success',
  })
  .input(DeleteRemediationConfigurationRequestSchema)
  .output(DeleteRemediationConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
