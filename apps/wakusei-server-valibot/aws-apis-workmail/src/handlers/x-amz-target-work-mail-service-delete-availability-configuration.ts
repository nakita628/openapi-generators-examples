import { os } from '@orpc/server'
import {
  DeleteAvailabilityConfigurationRequestSchema,
  DeleteAvailabilityConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceDeleteAvailabilityConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration',
    description:
      'Deletes the <code>AvailabilityConfiguration</code> for the given WorkMail organization and domain.',
    successDescription: 'Success',
  })
  .input(DeleteAvailabilityConfigurationRequestSchema)
  .output(DeleteAvailabilityConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
